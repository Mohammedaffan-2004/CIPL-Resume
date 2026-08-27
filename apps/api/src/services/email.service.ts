// Cross-cutting Infrastructure Service: Transactional Email Sender Adapter
export class EmailService {
  async sendEmail(to: string, subject: string, body: string): Promise<boolean> {
    // SMTP / Email Delivery Provider interface placeholder
    return true;
  }
}
