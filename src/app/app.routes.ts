import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TransactionComponent } from './transactions/transaction.component';
import { ProductComponent } from './products/product.component';
import { UserComponent } from './user/user.component';
import { RegisterComponent } from './register/register.component';
import { AdminGuard } from './auth/admin.guard';
import { AdminComponent } from './admin/admin.component';
import { TransactionsChartComponent } from './transactions/transactions-chart/transactions-chart.component';

export const routes: Routes = [
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{
		path: 'dashboard',
		component: DashboardComponent,
		canActivate: [AuthGuard],
		children: [
			{ path: 'users', component: UserComponent , canActivate: [AdminGuard] },
			{ path: 'products', component: ProductComponent },
			{ path: 'transactions', component: TransactionComponent },
			{ path: 'transactions-chart', component: TransactionsChartComponent },
			{ path: 'admin', component: AdminComponent, canActivate: [AdminGuard] },
			{ path: '', redirectTo: 'products', pathMatch: 'full' }
		]
	},
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
	{ path: '**', redirectTo: 'login' }
];
