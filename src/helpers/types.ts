// this the file for all customised types

import type { ReactElement } from "react";
import { type Node } from '@xyflow/react';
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

export type ProviderStatus = "connected" | "disconnected"

export type User = {
    id: string,
    fullName: string,
    email: string,
    password?: string,
    createdAt: Date,
    updatedAt: Date,
    seed?: {
        currentPlan: ""
    }
}

export type Provider = {
    id: string,
    platformName: string,
    platform: string,
    owner?:string,
    createdAt: Date,
    updatedAt: Date,
    status: ProviderStatus,
    seed?:{
        subscribersNumber?: number,
        avgSignalsPerDay?: number
    }
}

export type Trade = {
    id: string,
    signal: Signal,
    amountTraded:number,
    marge:number | undefined,
    createdAt: Date,
    updatedAt: Date
}

export type ProviderPlatForm = "telegram" | "instagram" | undefined

export type PrincingPlan = "beta" | "standard" | "vip"
export type PricingPlanItem = {
    _id:string,
    name: string;
    description: string; 
    price: string; 
    actionText: string; 
    advantages: string[]; 
    isCurrentPlan: boolean; 
    isPlanAvaliable: boolean; 
}

export type ChatMessage = {
    owner: string,
    sentAt: Date,
    content: string
}

export type FAQItem = {
    question:string,
    response: string
}


export type TraderAgentPlatform = "kucoin" | "binance" | "lbank"

export type TraderAgentStatus = "connected" | "disconnected"
export type TraderAgent = {
    id: string,
    platform: TraderAgentPlatform , // kucoin ? binance ? etc..
    name: string, // custom name given to this agent
    createdAt: Date,
    updatedAt: Date,
    status: TraderAgentStatus,
    seed?: {
        signalTradedNber?: number,
        connectedProvidersNber?:number
    }
}

export type CustomResponse = {code: string[], datas: any}

export type Insight = {
            percentageAmmountPerTrade: number,
            activeProvidersNber: number,
            totalProvidersNber: number,
            personalProvidersNber: number,
            activeTradersAgentNumber: number,
            totalTradersAgentNumber: number,
            totalAmmountTraded: number,
            totalBenefice: number,
            usageItem: " 4 months (52 weeks)",
            // ************************************** VAS FALLOIR REFACTORISER POUR AVOIR CURENTPLAN GLOBALEMENT AFIN DE L'UTILISER
            currentPlan?: PricingPlanItem
}

// pagination model for datastables  e
export type PaginationModel = {
    page: number,
    pageSize: number
};

// Pagination MetaDatas for datatables  like total rows in db
export type PaginationMetaData = {
    totalRows: number
}

export type CustomNotifType = "error" | "success";

/**
 * custom notification
 */
export type CustomNotif = {
    content:string,
    notifType: CustomNotifType,
    isDisplayed: boolean
}


// ref stuffs fot datatables
export interface DataTableRef {
  refresh: () => void;
}

// NB: les données reçcues via api vont être mappé comme suit::
export type TradingWorkflowLink = {provider: Provider | null, tradingAgent: TraderAgent | null}

export type TradingWorkflow = TradingWorkflowLink[];

// export type IconNodeDatas = {
//   header: string,
//   icon: string, // link to icon
//   footer: string,
// }

// export type IconNodeType = {
//     id:string,
//     position: {x:number, y: number},
//     data: IconNodeDatas,
//     type?: string

// }


export type IconNodeDatas = {
  header: string;
  icon: string;
  footer: string;
};

// extention du type Node de React Flow
export type IconNodeType = Node<IconNodeDatas> & {
  type: 'iconNode'; // Rend le champ type obligatoire et spécifique
};