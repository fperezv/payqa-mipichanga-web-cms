import {NgModule} from '@angular/core';
import {PayComponent} from './pay.component';
import {RouterModule, Routes} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatTabsModule} from '@angular/material/tabs';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatInputModule} from '@angular/material/input';
import {PaySuccessComponent} from './success/pay-success.component';
import {PayCompleteComponent} from './complete/pay-complete.component';
import {PayCancelComponent} from './cancel/pay-cancel.component';
import {PayErrorComponent} from './error/pay-error.component';

const routes: Routes = [
    {path: ':values', component: PayComponent},
    {
        path: 'action',
        children: [
            {path: 'success', component: PaySuccessComponent},
            {path: 'error', component: PayErrorComponent},
            {path: 'complete', component: PayCompleteComponent},
            {path: 'cancel', component: PayCancelComponent},
            {path: '**', redirectTo: 'error', pathMatch: 'full'}
        ]
    },

];

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forChild(routes),
        MatTabsModule,
        MatTableModule,
        MatButtonModule,
        MatTooltipModule,
        MatInputModule
    ],
    exports: [PayComponent],
    declarations: [
        PayComponent,
        PaySuccessComponent,
        PayErrorComponent,
        PayCompleteComponent,
        PayCancelComponent
    ]
})
export class PayModule {


}
