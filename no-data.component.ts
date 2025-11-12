import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-no-data',
  templateUrl: './no-data.component.html',
  styleUrls: ['./no-data.component.scss']
})
export class NoDataComponent {
  @Input() message: string = 'Không có dữ liệu';
  @Input() iconSize: string = ''; // Optional custom size class
  @Input() showIcon: boolean = true;
}
