/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod"
import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { userSchema } from "@/schema/user.schema";
import { UseFormReturn } from "react-hook-form";
import { useUserStore } from "@/store/userStore";
import { CustomCaption } from "../custom-caption";
import { Pencil, Trash2, CalendarIcon } from "lucide-react";

//COMPONENTS
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { FormError } from "@/components/form-error";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";

type UserFormValues = z.infer<typeof userSchema>;
type FormType = UseFormReturn<z.infer<typeof userSchema>>;

export function UserActions({ row, form }: {
    row: any;
    form: FormType;
}) {
    const { setUsers } = useUserStore();

    //DIALOG OPEN STATES
    const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)

    //LOADING STATES
    const [editLoading, setEditLoading] = useState<boolean>(false)
    const [deleteLoading, setDeleteLoading] = useState<boolean>(false)

    //API ERROR STATE
    const [editError, setEditError] = useState<string>("")

    const setEditValues = (name: string, dob: Date, email: string, password: string) => {
        form.setValue("name", name);
        form.setValue("dob", dob);
        form.setValue("email", email);
        form.setValue("password", password);
    };

    const fetchUsers = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            const users = await response.json();
            setUsers(users)
        } catch (error) {
            console.error("Error fetching users:", error);
            return [];
        }
    };

    const onEdit = async (values: z.infer<typeof userSchema> & { id: string }) => {
        setEditLoading(true)
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${values.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                const errorMessage = await response.json();
                setEditError(errorMessage.message || "Failed to update user")
                setEditDialogOpen(true)
            } else {
                resetForm()
                setEditDialogOpen(false)
                toast.success("User updated successfully")
            }
        } catch (error) {
            setEditError(error as string)
            setEditDialogOpen(true)
        } finally {
            await fetchUsers()
            setEditLoading(false)
        }
    }

    const onDelete = async (userId: string) => {
        setDeleteLoading(true)
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${userId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Failed to edit user");
            }
        } catch (error) {
            console.error("Error edit user:", error);
        }
        await fetchUsers()
        setDeleteLoading(false)
        toast.success("User deleted successfully")
    }

    const resetForm = () => {
        form.reset();
        setEditError('')
    }

    return (
        <div className="flex gap-2">
            <Dialog
                open={editDialogOpen}
                onOpenChange={(isOpen) => {
                    setEditDialogOpen(isOpen);
                    if (!isOpen) {
                        resetForm()
                    }
                }}
            >
                <DialogTrigger asChild>
                    <Button
                        className="bg-slate-100 hover:bg-slate-200/80"
                        size="icon"
                        onClick={() => {
                            setEditValues(
                                row.getValue("name") as string,
                                new Date(row.getValue("dob") as string),
                                row.getValue("email") as string,
                                row.getValue("password") as string
                            );
                        }}
                    >
                        <Pencil size={16} color="black" />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit User</DialogTitle>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit((values: UserFormValues) => onEdit({ ...values, id: row.original.id }))} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="dob"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                        <FormLabel>Date of birth</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant="outline"
                                                        className="pl-3 text-left font-normal"
                                                    >
                                                        {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={field.value}
                                                    onSelect={field.onChange}
                                                    disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                                                    components={{ Caption: CustomCaption }}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {
                                editError &&
                                <FormError>{editError}</FormError>
                            }
                            <Button type="submit" disabled={editLoading} className="w-20">
                                {editLoading ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 animate-spin">
                                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                    </svg>
                                ) : (
                                    <span>Edit</span>
                                )}
                            </Button>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="icon">
                        <Trash2 size={8} color="red" />
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this user?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            className="w-20"
                            onClick={() => onDelete(row.original.id)}
                            disabled={deleteLoading}
                        >
                            {deleteLoading ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 animate-spin">
                                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                                </svg>
                            ) : (
                                <span>Confirm</span>
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
