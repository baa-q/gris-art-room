const BASE_BOOKS=Object.freeze(["animals","sea","space","dino","rides","treats"]);
export const APPROVED_EXTENSION_IDS=Object.freeze(["sports","travel"]);
export function canDisplayBook(id){return BASE_BOOKS.includes(id)||APPROVED_EXTENSION_IDS.includes(id);}
