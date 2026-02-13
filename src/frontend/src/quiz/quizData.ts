export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: number;
}

export const quizData: QuizQuestion[] = [
    {
        question: "What i like about you?",
        options: [
            "Eyes",
            "Personality",
            "Smile",
            "Everything"
        ],
        correctAnswer: 3
    },
    {
        question: "Where was our first date?",
        options: [
            "A cafe",
            "A movie theatre",
            "Temple",
            "In my dreams"
        ],
        correctAnswer: 2
    },
    {
        question: "What was my first gift to you?",
        options: [
            "Chocolate",
            "Teddy",
            "Dress",
            "My heart"
        ],
        correctAnswer: 2
    },
    {
        question: "What do you like about me the most?",
        options: [
            "My looks",
            "My brain",
            "My humour",
            "Everything"
        ],
        correctAnswer: 3
    },
    {
        question: "Will you stay with me forever?",
        options: [
            "Yes",
            "Option A",
            "A&B",
            "A bigggg yessss"
        ],
        correctAnswer: 3
    }
];
