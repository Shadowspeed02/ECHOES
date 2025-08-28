import { Card } from '@/components/ui/card'
import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setBlog } from '@/redux/blogSlice'
import { Edit, Eye, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

// const invoices = [
//     {
//         invoice: "INV001",
//         paymentStatus: "Paid",
//         totalAmount: "$250.00",
//         paymentMethod: "Credit Card",
//     },
//     {
//         invoice: "INV002",
//         paymentStatus: "Pending",
//         totalAmount: "$150.00",
//         paymentMethod: "PayPal",
//     },
//     {
//         invoice: "INV003",
//         paymentStatus: "Unpaid",
//         totalAmount: "$350.00",
//         paymentMethod: "Bank Transfer",
//     },
//     {
//         invoice: "INV004",
//         paymentStatus: "Paid",
//         totalAmount: "$450.00",
//         paymentMethod: "Credit Card",
//     },
//     {
//         invoice: "INV005",
//         paymentStatus: "Paid",
//         totalAmount: "$550.00",
//         paymentMethod: "PayPal",
//     },
//     {
//         invoice: "INV006",
//         paymentStatus: "Pending",
//         totalAmount: "$200.00",
//         paymentMethod: "Bank Transfer",
//     },
//     {
//         invoice: "INV007",
//         paymentStatus: "Unpaid",
//         totalAmount: "$300.00",
//         paymentMethod: "Credit Card",
//     },
// ]

const YourBlog = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { blog } = useSelector(store => store.blog);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(null);

    const getOwnBlog = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/v1/blog/get-own-blogs`, 
                { withCredentials: true }
            );
            if (res.data.success) {
                dispatch(setBlog(res.data.blogs));
            }
        } catch (error) {
            console.error("Error fetching blogs:", error);
            setError(error.response?.data?.message || "Failed to fetch blogs");
            toast.error("Failed to fetch your blogs");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, title) => {
        const confirmDelete = window.confirm(`Are you sure you want to delete "${title}"?`);
        if (!confirmDelete) return;

        try {
            setDeleting(true);
            const res = await axios.delete(
                `${import.meta.env.VITE_API_URL}/api/v1/blog/delete/${id}`, 
                { withCredentials: true }
            );
            
            if (res.data.success) {
                const updatedBlogData = blog.filter(blogItem => blogItem._id !== id);
                dispatch(setBlog(updatedBlogData));
                toast.success(res.data.message || "Blog deleted successfully");
            } else {
                throw new Error(res.data.message || "Failed to delete blog");
            }
        } catch (error) {
            console.error("Error deleting blog:", error);
            toast.error(error.response?.data?.message || "Failed to delete blog");
        } finally {
            setDeleting(false);
        }
    };
    useEffect(() => {
        getOwnBlog()
    }, [])


    const formatDate = (index) => {
        const date = new Date(blog[index].createdAt)
        const formattedDate = date.toLocaleDateString("en-GB");
        return formattedDate
        // console.log("formattedDate", date);

    }

    return (
        <div className='pb-10 pt-20 md:ml-[320px] min-h-screen'>
            <div className='max-w-6xl mx-auto mt-8'>
                <Card className="w-full p-5 space-y-2 dark:bg-gray-800">
                    {loading ? (
                        <div className="flex justify-center items-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-8 text-red-500">
                            {error}
                        </div>
                    ) : blog?.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            No blogs found. Start writing your first blog!
                        </div>
                    ) : (
                        <Table>
                            <TableCaption>A list of your recent blogs.</TableCaption>
                            <TableHeader className="overflow-x-auto">
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-center">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="overflow-x-auto">
                                {blog?.map((item, index) => (
                                    <TableRow key={item._id || index}>
                                        <TableCell className="flex gap-4 items-center">
                                            {item.thumbnail && (
                                                <img 
                                                    src={item.thumbnail} 
                                                    alt={item.title} 
                                                    className='w-20 h-14 object-cover rounded-md hidden md:block' 
                                                />
                                            )}
                                            <h1 
                                                className='hover:underline cursor-pointer hover:text-primary transition-colors' 
                                                onClick={() => navigate(`/blogs/${item._id}`)}
                                            >
                                                {item.title}
                                            </h1>
                                        </TableCell>
                                        <TableCell>{item.category || 'Uncategorized'}</TableCell>
                                        <TableCell className="">{formatDate(index)}</TableCell>
                                        <TableCell className="text-center">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors">
                                                    <BsThreeDotsVertical />
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-[180px]">
                                                    <DropdownMenuItem 
                                                        onClick={() => navigate(`/blogs/${item._id}`)}
                                                        className="cursor-pointer"
                                                    >
                                                        <Eye className="mr-2 h-4 w-4" /> View
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        onClick={() => navigate(`/dashboard/write-blog/${item._id}`)}
                                                        className="cursor-pointer"
                                                    >
                                                        <Edit className="mr-2 h-4 w-4" /> Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        className="text-red-500 cursor-pointer focus:text-red-500 focus:bg-red-50 dark:focus:bg-red-950"
                                                        onClick={() => !deleting && handleDelete(item._id, item.title)}
                                                        disabled={deleting}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        {deleting ? 'Deleting...' : 'Delete'}
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </Card>
            </div>
        </div>
    )
}

export default YourBlog
