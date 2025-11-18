export enum Page {
    Password,
    Welcome,
    Game,
    Memories,
    Question,
    FinalSurprise,
    BalloonPop,
}

export interface Memory {
    id: number;
    image: string;
    caption: string;
    date: string;
    isLast?: boolean;
}