import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface QuizItem {
  id: number;
  name: string;
  image: string;
  isRecyclable: boolean;
  explanation: string;
}

@Component({
  selector: 'app-quiz',
  imports: [CommonModule, RouterLink],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz {
  private readonly quizItems: QuizItem[] = [
    {
      id: 1,
      name: 'Garrafa plástica vazia',
      image: '🧴',
      isRecyclable: true,
      explanation: 'Garrafas plásticas são recicláveis! Lembre-se de enxaguar antes de descartar.'
    },
    {
      id: 2,
      name: 'Papel higiênico usado',
      image: '🧻',
      isRecyclable: false,
      explanation: 'Papel higiênico usado não é reciclável por estar contaminado.'
    },
    {
      id: 3,
      name: 'Lata de alumínio',
      image: '🥫',
      isRecyclable: true,
      explanation: 'Latas de alumínio são recicláveis! Enxágue antes de descartar.'
    },
    {
      id: 4,
      name: 'Resto de comida',
      image: '🍔',
      isRecyclable: false,
      explanation: 'Restos de comida vão para o lixo orgânico/úmido, não são recicláveis.'
    },
    {
      id: 5,
      name: 'Jornal',
      image: '📰',
      isRecyclable: true,
      explanation: 'Jornais são recicláveis! Papel limpo e seco pode ser reciclado.'
    },
    {
      id: 6,
      name: 'Fralda usada',
      image: '👶',
      isRecyclable: false,
      explanation: 'Fraldas usadas não são recicláveis, vão para o lixo comum.'
    },
    {
      id: 7,
      name: 'Caixa de papelão',
      image: '📦',
      isRecyclable: true,
      explanation: 'Caixas de papelão são recicláveis! Desmonte para economizar espaço.'
    },
    {
      id: 9,
      name: 'Garrafa de vidro',
      image: '🍾',
      isRecyclable: true,
      explanation: 'Garrafas de vidro são recicláveis! Envolva em jornal se quebradas.'
    },
    {
      id: 10,
      name: 'Embalagem metalizada',
      image: '🍫',
      isRecyclable: false,
      explanation: 'Embalagens metalizadas (como de salgadinhos) geralmente não são recicláveis.'
    },
    {
      id: 11,
      name: 'Livros',
      image: '📕',
      isRecyclable: true,
      explanation: 'Livros são recicláveis! Papel limpo pode ser reciclado.'
    },
    {
      id: 12,
      name: 'Pilha',
      image: '🔋',
      isRecyclable: false,
      explanation: 'Pilhas não vão no lixo comum! Devem ser descartadas em coletores específicos.'
    },
    {
      id: 13,
      name: 'Pote de plástico',
      image: '🥡',
      isRecyclable: true,
      explanation: 'Potes de plástico limpos são recicláveis! Enxágue antes de descartar.'
    },
    {
      id: 15,
      name: 'Sacola plástica',
      image: '🛍️',
      isRecyclable: true,
      explanation: 'Sacolas plásticas limpas são recicláveis! Prefira reutilizá-las.'
    },
    {
      id: 17,
      name: 'Pote de milkshake',
      image: '🥤',
      isRecyclable: true,
      explanation: 'Potes e copos de refrigerante são recicláveis! Enxágue antes.'
    },
    {
      id: 18,
      name: 'Esponja de cozinha',
      image: '🧽',
      isRecyclable: false,
      explanation: 'Esponjas de cozinha não são recicláveis, vão para o lixo comum. Dica: O Parque Ecológico de São Carlos aceita esponjas para reciclagem na administração.'
    },
    {
      id: 19,
      name: 'Envelope de papel',
      image: '✉️',
      isRecyclable: true,
      explanation: 'Envelopes de papel são recicláveis! Remova plásticos ou janelas antes.'
    },
    {
      id: 20,
      name: 'Copo descartável sujo',
      image: '🥛',
      isRecyclable: false,
      explanation: 'Copos descartáveis sujos com resíduos não são recicláveis.'
    },
    {
      id: 21,
      name: 'Meia velha',
      image: '🧦',
      isRecyclable: false,
      explanation: 'Roupas e tecidos velhos não vão no lixo reciclável. Doe ou descarte no lixo comum.'
    },
    {
      id: 22,
      name: 'Medicamento',
      image: '💊',
      isRecyclable: false,
      explanation: 'Medicamentos não vão no lixo comum! Devolva em farmácias com pontos de coleta.'
    },
    {
      id: 23,
      name: 'Cabos e eletrônicos',
      image: '🔌',
      isRecyclable: false,
      explanation: 'Cabos e eletrônicos são lixo especial! Leve a pontos de coleta de eletrônicos.'
    }
  ];

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  selectedQuizItems = signal<QuizItem[]>(this.shuffleArray(this.quizItems).slice(0, 10));
  currentIndex = signal(0);
  score = signal(0);
  showFeedback = signal(false);
  lastAnswerCorrect = signal(false);
  gameFinished = signal(false);

  currentItem = computed(() => this.selectedQuizItems()[this.currentIndex()]);
  progress = computed(() => Math.round(((this.currentIndex() + 1) / this.selectedQuizItems().length) * 100));
  totalQuestions = computed(() => this.selectedQuizItems().length);

  answer(isRecyclable: boolean): void {
    const correct = this.currentItem().isRecyclable === isRecyclable;
    this.lastAnswerCorrect.set(correct);
    
    if (correct) {
      this.score.update(s => s + 1);
    }
    
    this.showFeedback.set(true);
  }

  nextQuestion(): void {
    this.showFeedback.set(false);
    
    if (this.currentIndex() < this.selectedQuizItems().length - 1) {
      this.currentIndex.update(i => i + 1);
    } else {
      this.gameFinished.set(true);
    }
  }

  restart(): void {
    this.selectedQuizItems.set(this.shuffleArray(this.quizItems).slice(0, 10));
    this.currentIndex.set(0);
    this.score.set(0);
    this.showFeedback.set(false);
    this.gameFinished.set(false);
  }
}
