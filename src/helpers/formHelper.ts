export type FieldType = "text" | "textarea" | "date" | "number";

export interface AutoField {
  name: string;
  label: string;
  type: FieldType;
}

export const generateFieldsFromModel = (model: Record<string, any>): AutoField[] => {
  return Object.keys(model).map((key) => {
    const value = model[key];
    let type: FieldType = "text";

    if (typeof value === "number") type = "number";
    else if (value instanceof Date) type = "date";
    else if (typeof value === "string" && value.length > 50) type = "textarea";

    return {
      name: key,
      label: key.charAt(0).toUpperCase() + key.slice(1),
      type,
    };
  });
};