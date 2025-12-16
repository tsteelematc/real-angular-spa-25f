export type quiz = {
    name: string;
    showDelete: boolean;
    color: string;
};

export const deleteQuiz = (
    quizzes: quiz[]
    , quizToDelete: quiz
): quiz[] => quizzes.filter(
    q => q !== quizToDelete
);

export const addQuiz = (
    quizzes: quiz[] 
    , newQuizName: string
): quiz[] => [
    ...quizzes
    , {
        name: newQuizName
        , showDelete: newQuizName === "Funny Quiz"
            ? true
            : false
        , color: newQuizName === "Funny Quiz"
            ? "purple"
            : "darkgreen"
    }
];