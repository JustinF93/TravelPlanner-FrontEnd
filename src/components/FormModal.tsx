import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";

// Field types
export type FieldType = "text" | "textarea" | "date" | "number";

export interface AutoField {
  name: string;
  label: string;
  type: FieldType;
}

// Constrain T to include startDate and endDate for trips
interface TripFormFields {
  startDate: Date;
  endDate: Date;
  [key: string]: any;
}

interface FormModalProps<T extends TripFormFields> {
  open: boolean;
  title: string;
  initialValues: Partial<T>;
  onClose: () => void;
  onSubmit: (values: T) => void | Promise<void>;
  fields?: AutoField[];
  validate?: (values: Partial<T>) => Record<string, string>;
}

export const FormModal = <T extends TripFormFields>({
  open,
  title,
  initialValues,
  onClose,
  onSubmit,
  fields,
  validate,
}: FormModalProps<T>) => {
  const [values, setValues] = useState<Partial<T>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setValues(initialValues);
      setErrors({});
    }
  }, [open, initialValues]);

  const handleChange = (name: keyof T, value: any) => {
    setValues((prev) => {
      const newValues = { ...prev };
      newValues[name] = value;

      // Auto-adjust endDate if startDate changes
      if (name === "startDate" && newValues.endDate && newValues.endDate <= value) {
        newValues.endDate = dayjs(value).add(1, "day").toDate();
      }

      return newValues;
    });
  };

  const handleSubmit = async () => {
    if (validate) {
      const validationErrors = validate(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }

    await onSubmit(values as T);
    setValues(initialValues);
    setErrors({});
    onClose();
  };

  const renderedFields =
    fields ??
    Object.keys(initialValues).map((key) => {
      const value = (initialValues as any)[key];
      let type: FieldType = "text";
      if (typeof value === "number") type = "number";
      else if (value instanceof Date) type = "date";
      else if (typeof value === "string" && value.length > 50) type = "textarea";

      return { name: key, label: key.charAt(0).toUpperCase() + key.slice(1), type };
    });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        {renderedFields.map((field) => {
          if (field.type === "text" || field.type === "textarea") {
            return (
              <TextField
                key={field.name}
                label={field.label}
                value={(values as any)[field.name] ?? ""}
                onChange={(e) => handleChange(field.name as keyof T, e.target.value)}
                multiline={field.type === "textarea"}
                rows={field.type === "textarea" ? 3 : 1}
                fullWidth
                error={!!errors[field.name]}
                helperText={errors[field.name]}
              />
            );
          }

          if (field.type === "date") {
            return (
              <LocalizationProvider key={field.name} dateAdapter={AdapterDayjs}>
                <DatePicker
                  label={field.label}
                  value={(values as any)[field.name] ? dayjs((values as any)[field.name]) : dayjs()}
                  onChange={(date: Dayjs | null) =>
                    handleChange(field.name as keyof T, date?.toDate())
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                      error: !!errors[field.name],
                      helperText: errors[field.name],
                    },
                  }}
                />
              </LocalizationProvider>
            );
          }

          return null;
        })}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};
