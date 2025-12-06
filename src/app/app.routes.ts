import { Routes } from '@angular/router';
import { RestaurantListingComponent } from './restaurant-listing/componets/restaurant-listing/restaurant-listing.component';
import { FoodCatalogueComponent } from './food-catalogue/componets/food-catalogue/food-catalogue.component';
import { OrderSummaryComponent } from './order-summary/component/order-summary.component';

export const routes: Routes = [ 
    
    { path: '', redirectTo: 'restaurant-listing', pathMatch: 'full' },
    { path: '', component: RestaurantListingComponent },
     {path: 'food-catalogue/:id', component: FoodCatalogueComponent },
       { path: 'orderSummary', component: OrderSummaryComponent }
];
