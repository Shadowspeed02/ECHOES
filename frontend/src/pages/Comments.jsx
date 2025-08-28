import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import axios from 'axios'
import { Edit, Eye, Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Comments = () => {
    const [allComments, setAllComments] = useState([])
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getTotalComments = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/v1/comment/my-blogs/comments`,
                { withCredentials: true }
            );
            if (res.data.success) {
                setAllComments(res.data.comments);
            }
        } catch (error) {
            console.error("Error fetching comments:", error);
            setError(error.response?.data?.message || "Failed to fetch comments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTotalComments();
    }, []);
    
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
                ) : allComments?.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        No comments found on your blogs.
                    </div>
                ) : (
                    <Table>
                        <TableCaption>A list of your recent comments.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Blog Title</TableHead>
                                <TableHead>Comment</TableHead>
                                <TableHead>Author</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allComments?.map((comment, index) => (
                                <TableRow key={index}>
                                    <TableCell className="flex gap-4 items-center">
                                        {comment?.postId?.title || 'Untitled Blog'}
                                    </TableCell>
                                    <TableCell>{comment?.content}</TableCell>
                                    <TableCell>{comment?.userId?.firstName || 'Unknown'}</TableCell>
                                    <TableCell className="text-right flex gap-3 items-center justify-center">
                                        <Eye 
                                            className='cursor-pointer hover:text-primary' 
                                            onClick={() => navigate(`/blogs/${comment?.postId?._id}`)} 
                                        />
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

export default Comments
