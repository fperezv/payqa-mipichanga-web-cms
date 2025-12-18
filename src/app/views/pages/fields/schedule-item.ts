export class ScheduleItem {

  startHour: number;
  endHour: number;
  displayValue: string;
  checked?: boolean = false;

}

export const mainSchedule: ScheduleItem[] = [
  {startHour: 6, endHour: 7, displayValue: '6:00 am - 7:00 am'},
  {startHour: 7, endHour: 8, displayValue: '7:00 am - 8:00 am'},
  {startHour: 8, endHour: 9, displayValue: '8:00 am - 9:00 am'},
  {startHour: 9, endHour: 10, displayValue: '9:00 am - 10:00 am'},
  {startHour: 10, endHour: 11, displayValue: '10:00 am - 11:00 am'},
  {startHour: 11, endHour: 12, displayValue: '11:00 am - 12:00 pm'},
  {startHour: 12, endHour: 13, displayValue: '12:00 pm - 1:00 pm'},
  {startHour: 13, endHour: 14, displayValue: '1:00 pm - 2:00 pm'},
  {startHour: 14, endHour: 15, displayValue: '2:00 pm - 3:00 pm'},
  {startHour: 15, endHour: 16, displayValue: '3:00 pm - 4:00 pm'},
  {startHour: 16, endHour: 17, displayValue: '4:00 pm - 5:00 pm'},
  {startHour: 17, endHour: 18, displayValue: '5:00 pm - 6:00 pm'},
  {startHour: 18, endHour: 19, displayValue: '6:00 pm - 7:00 pm'},
  {startHour: 19, endHour: 20, displayValue: '7:00 pm - 8:00 pm'},
  {startHour: 20, endHour: 21, displayValue: '8:00 pm - 9:00 pm'},
  {startHour: 21, endHour: 22, displayValue: '9:00 pm - 10:00 pm'},
  {startHour: 22, endHour: 23, displayValue: '10:00 pm - 11:00 pm'},
  {startHour: 23, endHour: 0, displayValue: '11:00 pm - 12:00 am'},
]
