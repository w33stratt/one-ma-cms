import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DataCharacterComponent } from "./data-character/data-character.component";
import { DataCapacityComponent } from "./data-capacity/data-capacity.component";
import { DataCapitalComponent } from "./data-capital/data-capital.component";
import { DataCollateralComponent } from "./data-collateral/data-collateral.component";
import { DataConditionComponent } from "./data-condition/data-condition.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary-analisa5c',
  imports: [CommonModule, FontAwesomeModule, DataCharacterComponent, DataCapacityComponent, DataCapitalComponent, DataCollateralComponent, DataConditionComponent],
  templateUrl: './summary-analisa5c.component.html',
  styleUrl: './summary-analisa5c.component.scss'
})
export class SummaryAnalisa5cComponent {
  analisa5c = [
    { title: 'Character' },
    { title: 'Capacity' },
    { title: 'Capital' },
    { title: 'Collateral' },
    { title: 'Condition' },
  ];

}
