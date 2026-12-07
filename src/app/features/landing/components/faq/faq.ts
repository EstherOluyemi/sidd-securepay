import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  signal,
} from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [],
  templateUrl: './faq.html',
})
export class Faq {
  @ViewChildren('faqButton')
  private faqButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  readonly expandedIndex = signal<number | null>(null);

  readonly faqs: FaqItem[] = [
    {
      question: 'How does Pay with Transfer work?',
      answer:
        'Your customer gets a bank account number and sends a transfer. Once the payment is received, you’re notified instantly.',
    },
    {
      question: 'Do I need to generate a new account for every customer?',
      answer:
        'You can choose between a one-time (Dynamic) account for each transaction or a fixed (Static) account for regular customers.',
    },
    {
      question: 'How fast will I see the payment?',
      answer:
        'You get notified in real time as soon as the transfer is completed.',
    },
    {
      question: 'What happens if a customer sends the wrong amount?',
      answer:
        'You’ll still receive the payment, and it will be marked for review on your dashboard for reconciliation.',
    },
    {
      question: 'Can I set custom rules for splitting payments?',
      answer:
        'Yes. You can configure split percentages, fixed amounts, or conditional logic using your dashboard or APIs.',
    },
  ];

  toggleFaq(index: number): void {
    this.expandedIndex.update((current) =>
      current === index ? null : index,
    );
  }

  onQuestionKeydown(event: KeyboardEvent, index: number): void {
    const buttons = this.faqButtons?.toArray();
    if (!buttons?.length) {
      return;
    }

    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (index + 1) % buttons.length;
        break;
      case 'ArrowUp':
        nextIndex = (index - 1 + buttons.length) % buttons.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = buttons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    buttons[nextIndex]?.nativeElement.focus();
  }
}
