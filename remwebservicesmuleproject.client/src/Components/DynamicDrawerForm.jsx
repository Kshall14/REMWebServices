import React, { useState, useEffect } from 'react';
import {Drawer,Box,Typography,TextField,Button } from "@mui/material"

const DynamicDrawerForm = ({
    open,
    onClose,
    title = "Add Web Promotion Item",
    fields = [],
    initialValues = {},
    onSubmit }) => {
    const [formValues, setFormValues] = useState({});
    useEffect(() => {
        if (open) {
            setFormValues(initialValues || {});
        }
    }, [open, initialValues]);

    const handleChange = (name, value) => {
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        onSubmit(formValues);
        onClose();
    };
    return (
        <Drawer
            anchor="bottom"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    height: "60%",        // adjust height of drawer
                    borderTopLeftRadius: 12,
                    borderTopRightRadius: 12,
                }
            }}
        >
            <Box p={3} height="100%" display="flex" flexDirection="column">
                <Typography variant="h6" mb={2}>
                    {title}
                </Typography>

                <Box flex={1} overflow="auto">
                    {fields.map((field) => (
                        <TextField
                            key={field.name}
                            fullWidth
                            type={field.type || "text"}
                            label={field.label}
                            value={formValues[field.name] || ""}
                            onChange={(e) => handleChange(field.name, e.target.value)}
                            margin="normal"
                        />
                    ))}
                </Box>

                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleSave}
                    sx={{ mt: 2 }}
                >
                    Save
                </Button>
            </Box>
        </Drawer>
    );
}

export default DynamicDrawerForm;