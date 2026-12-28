export {};//makes the file a module so its variable names dont clash with browser global like `name` or status 
//basic types 
const userName: string = "Asha";
const age: number = 20;
const isStudent: boolean = true;
const temps: number[] = [22, 25, 19, 30, 27];
const place: [string, number] = ["Bengaluru", 24];// a tuple
const city = "Bengaluru";// no annotation typescript inferes string
console.log(userName, age, isStudent, temps, place, city);
// functions
function greet(person: string): string {
    return "Hello, " + person;
}
console.log(greet("Asha"));
// inferences
interface Show {
    readonly id: number;
    name: string;
    genres: string[];
    premiered: string | null;
    rating: { average: number | null };
    summary?: string;
}

const show: Show = {
    id: 1,
    name: "Under the Dome",
    genres: ["Drama", "Science-Fiction"],
    premiered: "2013-06-24",
    rating: { average: 6.5 },
};

function getYear(s: Show): string {
    return s.premiered ? s.premiered.slice(0,4) : "Unknown";
}
console.log(show.name, getYear(show));
//type aliases and literal unions
type Status = "todo" | "in-progress" | "done";

function printStatus(status: Status): void {
  console.log(status);
}

printStatus("todo");
printStatus("done");
//ueility types
type ShowPreview = Pick<Show, "id" | "name">;
type ShowDraft = Omit<Show, "id">;
type ShowPatch = Partial<Show>;

const preview: ShowPreview = { id: 1, name: "Under the Dome"};
const draft: ShowDraft = {
    name: "New show",
    genres: [],
    premiered: null,
    rating: { average: null },
};
const patch: ShowPatch = { name: "Renamed"};
const ratingsByName: Record<string, number> = { "Under the Dome": 6.5};
console.log(preview, patch, ratingsByName, draft.name);
// Generics
function firstItem<T>(items: T[]): T | undefined {
    return items[0];
}
console.log(firstItem(temps), firstItem(["a", "b"]));

async function fetchData<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error("Request failed (status " + res.status + ")");
    }
    return res.json();
}
//narrowing
function describe(value: string | number): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    return value.toFixed(1);
}
console.log(describe("abc"), describe(3));
//discriminated union
type FetchState = 
    | { status: "loading"}
    | { status: "error"; message: string }
    | { status: "success"; shows: Show[] };

function render(state: FetchState): string {
    switch (state.status) {
        case "loading":
            return "Loading...";
        case "error":
            return state.message;
        case "success":
            return "Loaded " + state.shows.length + " show(s)";
    }
}

const states: FetchState[] = [
    { status: "loading"},
    { status: "error", message: "Network error"},
    { status: "success", shows: [show]},
];
for (const s of states) {
    console.log(render(s));
}
//unknown insted of any 
function parseJson(text: string): unknown {
    return JSON.parse(text);
}
const parsed = parseJson('{"title":"Hello"}');
if (typeof parsed === "object" && parsed !==null && "title" in parsed) {
    console.log("title is", parsed.title);
}
//run the generic getch
async function main() {
    const shows = await fetchData<Show[]>("https://api.tvmaze.com/shows?page=0");
    console.log("Loaded", shows.length, "show. First:", shows[0].name);
}
main().catch((err) => console.error(err));