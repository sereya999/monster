export enum MonsterType{
    PLANT = "plant",
    ELECTRIC = "electric",
    FIRE = "fire",
    WATER = "water",
}

export interface IMonsterProperties{
    imageUrl: string;
    color: string;
}

export const MonsterTypeProperties: {[key: string]: IMonsterProperties} = {
    [MonsterType.PLANT]: {
       imageUrl: "img/chat.jpg", 
       color: 'rgba(135, 255, 124)'
    },
    [MonsterType.ELECTRIC]: {
        imageUrl: "img/chat.jpg", 
        color: 'rgba(255, 255, 104)'
     },
     [MonsterType.FIRE]: {
        imageUrl: "img/chat.jpg", 
        color: 'rgba(255, 104, 104)'
     },
     [MonsterType.WATER]: {
        imageUrl: "img/chat.jpg", 
        color: 'rgba(118, 235, 255)'
     },

}