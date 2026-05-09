export interface ImageObject {
    id?: string;
    url?: string;
    path?: string;
    src?: string;
    name?: string;
    filename?: string;
    [key: string]: any;
}

export type ImageType = string | ImageObject;