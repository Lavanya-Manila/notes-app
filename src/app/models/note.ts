export interface Note {
  id: number;
  title: string;
  content: string;
  category: string;
  isFavorite: boolean;
  createdDate: Date;
}