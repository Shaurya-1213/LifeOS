export class GreetingService {
  static getGreeting(name: string = 'User'): string {
    const hour = new Date().getHours();
    let timeGreeting = 'Good evening';
    
    if (hour < 12) timeGreeting = 'Good morning';
    else if (hour < 18) timeGreeting = 'Good afternoon';
    
    return `${timeGreeting}, ${name}`;
  }
}
