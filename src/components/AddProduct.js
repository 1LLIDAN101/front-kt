import React from 'react'
import { useState } from "react";

export default function AddProduct(){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [poster, setPoster] = useState("")
    console.log(poster);
    
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [city, setCity] = useState("")
    const [userId, setUserId] = useState("")

    const handleAddProduct = async () =>{
        if ( !title || !poster || !description || !price || !category || !city || !userId) {
            alert("Заполните все данные")
            return
            
        }

        const data = new FormData()
        data.append("id", Date.now())
        data.append("title", title)
        data.append("description", description)
        data.append("images", poster)
        data.append("price", price)
        data.append("category", category)
        data.append("city", city)
        data.append("userId", userId)

        try {
            const response = await fetch("http://localhost:5000/api/ads/addads", {
                method: "POST",
                body: data
            })
            const result = await response.json()
            if (!response.ok) {
                throw new Error("Ошибка при добавлении товара: " + result.message)
            }
            alert("Товар успешно добавлен")
        } catch (error) {
            
        }
    }

    return(
        <>
        <h1>Добавление товара</h1>
        <div>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Заголовок"/>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание"/>
            <input type="file"  onChange={(e) => setPoster(e.target.files[0])} placeholder="Загрузите постер"/>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Цена"/>
            <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Категория"/>
            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Город"/>
            <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="Айди"/>
            <button onClick={() => handleAddProduct()}>Добавить</button>
        </div>
        

        </>
    )
}