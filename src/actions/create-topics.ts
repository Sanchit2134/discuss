"use server"
import { auth } from "@/auth";
import { prisma } from "@/lib";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";// Use the actual relative path in your project
import { Topic } from '@prisma/client';




type CreateTopicFormState = {
    errors: {
        name?: string[],
        description?: string[], 
        formError?: string[]
    }
} 

//Form Validation
const createTopicSchema = z.object({
    name: z.string().min(3).regex(/^[a-z-]+$/, {message: "Must be in lowercase letter without space "}),
    description: z.string().min(10)
}) 

export const createForm = async(prevState:CreateTopicFormState ,formData:FormData): Promise<CreateTopicFormState>=>{

    const result = createTopicSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description")
    })
    if(!result.success){
        return{
            errors: result.error.flatten().fieldErrors
        }
    }
    //user is not authenticated
    const session = await auth()
    if(!session || !session.user){
        return {
            errors:{
                formError: ["You've to login first"]
            }
        }
    }
    let topic: Topic 
    try {
        topic = await prisma.topic.create({
            data:{
                slug: result.data.name,
                description: result.data.description
            }
        })
    } catch (error) {
        if(error instanceof Error){
            return{
                errors: {
                    formError: [error.message]
                }
            }
        }else{
            return{
                errors: {
                    formError: ["Something went wrong."]
                }
            }
        }
    }
    revalidatePath('/')
    redirect(`/topics/${topic.slug}`)
} 