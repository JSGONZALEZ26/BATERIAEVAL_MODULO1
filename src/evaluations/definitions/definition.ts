export interface Definition {
     strId: string;
     strName: string;
     strDescription: string;
     intScore: number;
     dttCreationDate: Date;
     dttUpdateDate: Date | null;
     bolActive: boolean;
}