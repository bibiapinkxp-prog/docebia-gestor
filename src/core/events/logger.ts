export class EventLogger {
  private static isDev(): boolean {
    return Boolean((import.meta as any).env?.DEV);
  }

  public static logPublish<K extends string>(event: K, payload: unknown, subscribersCount: number): void {
    if (EventLogger.isDev()) {
      console.groupCollapsed(
        `%c[EVENT BUS]%c ${event} %c(${subscribersCount} ouvintes)`,
        'color: #d97706; font-weight: bold;',
        'color: #0284c7; font-weight: bold;',
        'color: #6b7280; font-weight: normal;'
      );
      console.log('Payload:', payload);
      console.groupEnd();
    }
  }

  public static logDispatch<K extends string>(event: K, subscriberName: string): void {
    if (EventLogger.isDev()) {
      console.log(
        `%c  └─> Recebido por:%c ${subscriberName}`,
        'color: #10b981;',
        'color: #374151; font-weight: bold;'
      );
    }
  }
}