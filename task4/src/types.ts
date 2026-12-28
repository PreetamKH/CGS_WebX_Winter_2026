export interface Show {
    id: number;
    name: string;
    genres: string[];
    premiered: string | null;
    rating: { average: number | null };
    image: { medium: string; original: string } | null;
}

export type FetchState = 
    | { status: "loading" }
    | { status: "error"; message: string }
    | { status: "success"; shows: Show[] };
export type SortOption = "default" | "rating" | "name";

export function isSortOption(value: string): value is SortOption {
    return value === "default" || value === "rating" || value === "name";
}

export function isNumberArray(value: unknown): value is number[] {
    return (
        Array.isArray(value) && 
        value.every((item: unknown) => typeof item === "number")
    );
}