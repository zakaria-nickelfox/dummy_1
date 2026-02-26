// Rule 39: Event class must have a constructor that accepts the payload object
export class NotificationEvent {
  constructor(public readonly payload: { notification: any; sendEmail: boolean }) {} // Rule 39, 44
}
