export interface Banner {
    id: string;
    heading: string;
    body: string;
    image: string;
    topBrands : Brand[];
}
export interface Brand {
    id: string;
    name: string;
    image: string;
}

