// this the file for all customised types

export type NestedTable<T> = { [key: string]: { [key:string] : T } };


export type Signal = {
    id: string,
    pair: string;
    tp: number[];
    sl: number;
    entryUpperBorn: number;
    entryLowerBorn: number;
    createdAt: Date;
    type: string;
}