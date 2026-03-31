import React, { useState, type ChangeEvent, type FormEvent } from "react";
import type { Post } from "../../model/types";

interface Props {
    onSubmit: (post: Omit<Post, 'id'>) => void 
}

const initialFormState = {
    title: "",
    views: 0
}

export function CreatePostForm({ onSubmit }: Props){
    const [state, setState] = useState(initialFormState)

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setState(prev => ({...prev, [e.target.name]: e.target.value}))
    }

    const handleNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
        setState(prev => ({...prev, [e.target.name]: Number(e.target.value)}))
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit(state)
        setState(initialFormState)
    }

    return (
    <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title: </label>
        <input type="text" name="title" value={state.title} id="title" onChange={onChange}/>
        <br />
        <label htmlFor="views">Views </label>
        <input type="number" name="views" value={state.views} id="views" onChange={handleNumberChange}/>
        <br />
        <button type="submit">Submit</button>
    </form>
    )
}