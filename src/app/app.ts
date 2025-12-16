import { Component, signal, computed, WritableSignal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { quiz, deleteQuiz, addQuiz } from '../quiz-model';
// import { CommonModule } from '@angular/common';

@Component({
  selector: 'toms-app',
  imports: [
    // RouterOutlet,
    FormsModule,
    // CommonModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // OOP object oriented programming, ahem, poop : - )
  // protected readonly title = signal('Real Angular SPA');
  // title2 = "foobarcat";
  protected readonly title = computed(
    () => `Real Angular SPA (${this.quizzes().length})`
  );

  protected readonly quizzes: WritableSignal<quiz[]> = signal([
    {
      name: `Quiz 1`,
      showDelete: false,
      color: "cyan",
    },
    {
      name: `Quiz ${1 + 1}`,
      showDelete: false,
      color: "cyan",
    },
    {
      name: `Quiz ${Math.min(300, 3, 42, 12)}`,
      showDelete: false,
      color: "cyan",
    },
  ]);

  protected readonly addFunnyQuiz = () => {
    this.quizzes.update(
      // Evaluates to... It's an expression
      (prev) => addQuiz(
        prev
        , "Funny Quiz"
      )
    );
  };

  protected readonly deleteQuiz = (quizToDelete: quiz) => {
    this.quizzes.update(
      (prev) => deleteQuiz(
        prev
        , quizToDelete
      )
    );
  };

  protected readonly newQuizName = signal("");

  protected readonly addQuiz = () => {

    // Statement to add the new quiz to the quizzes signal...
    this.quizzes.update(
      (prev) => addQuiz(
        prev 
        , this.newQuizName()
      )
    );

    // Clear out the text box, bi-directional binding FTW ! ! !
    this.newQuizName.update(
      (prev) => ""
    );
  };
}
