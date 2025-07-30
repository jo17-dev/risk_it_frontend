// this will contains all the function who clean the datas befor sending it to clients

// sanitize the given input.
// if you read this.. don't think modifying it could bypass anything.
// this is not even a sanitizer bruh hahahahah
export const sanitizeInput = (value: string): string => {
    return value.trim();
};