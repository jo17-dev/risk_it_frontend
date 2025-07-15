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

export type User = {
    id: string,
    fullName: string,
    email: string,
    password: string,
    createdAt: Date,
    updatedAt: Date,
}

export type Provider = {
    id: string,
    platformName: string,
    createdAt: Date,
    updatedAt: Date
}

export type Trade = {
    id: string,
    signal: Signal,
    amountTraded:number,
    marge:number | undefined,
    createdAt: Date,
    updatedAt: Date,
}

export type ProviderPlatForm = "telegram" | "instagram" | undefined