import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets.js'
import { StoreContext } from '../../contexApi/StoreContext.jsx'
import './Edit.css'
import axios from 'axios'

const Edit = () => {
    const { SERVER_URL, isEdit, setIsEdit, data, setData } = useContext(StoreContext)
    const [image, setImage] = useState(data.image ? `http://localhost:8000/images/${data.image}` : assets.upload_area)


    const onSubmitHandler = async (event) => {
        event.preventDefault()
        try {

            const response = await axios.post(SERVER_URL + "/api/food/save", data)

            if (response.data.success) {
                console.log("Item Save : successfully");

                setData({
                    name: "",
                    description: "",
                    price: "",
                    category: "Salad",
                    tags: ""
                })
                setIsEdit(false)
                
            }
        } catch (error) {
            console.log(error.response?.data?.message || "Error in saving loc:adminpanel");
        }
    }

    const onChangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value

        setData((data) => { return { ...data, [name]: value } })
    }

    return (
        <div className={`edit ${isEdit ? "fixed inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm" : "hidden"}`}>
            <form className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full space-y-4" onSubmit={onSubmitHandler}
                encType="multipart/form-data"
            >

                <button
                    type="button"
                    onClick={() => setIsEdit(false)}
                    className=" text-blue-600 hover:text-gray-700" >
                    Back
                </button>

                <div className="add-img-upload flex flex-col items-center">
                    <p className="font-medium mb-2">Item Image</p>
                    <label htmlFor="image" className="cursor-pointer">
                        <img
                            src={data.image ? `http://localhost:8000/images/${data.image}` : assets.upload_area}
                            alt="Preview"
                            className="max-w-[100px] max-h-[100px] object-cover rounded-md mt-2"
                        />

                    </label>
                    <input
                        type="file"
                        id="image"
                        hidden
                    />
                </div>
                <div className="add-product-name flex flex-col">
                    <p className="font-medium mb-1">Product Name</p>
                    <input
                        onChange={onChangeHandler}
                        value={data.name}
                        type="text"
                        name="name"
                        placeholder="Type here"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="add-product-description flex flex-col">
                    <p className="font-medium mb-1">Product Description</p>
                    <textarea
                        onChange={onChangeHandler}
                        value={data.description}
                        name="description"
                        rows="4"
                        placeholder="Write content here"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="add-product-tags flex flex-col">
                    <p className="font-medium mb-1">Tags</p>
                    <textarea
                        onChange={onChangeHandler}
                        value={data.tags}
                        name="tags"
                        rows="3"
                        placeholder="Provide Tags..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <div className="add-category-price flex gap-4">
                    <div className="add-category flex flex-col w-1/2">
                        <p className="font-medium mb-1">Product Category</p>
                        <select
                            onChange={onChangeHandler}
                            name="category"
                            value={data.category}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="Salad">Salad</option>
                            <option value="Rolls">Rolls</option>
                            <option value="Deserts">Deserts</option>
                            <option value="Sandwich">Sandwich</option>
                            <option value="Cake">Cake</option>
                            <option value="Pure Veg">Pure Veg</option>
                            <option value="Pasta">Pasta</option>
                            <option value="Noodles">Noodles</option>
                            <option value="Pizza">Pizza</option>
                            <option value="Burger">Burger</option>
                            <option value="South Indian">South Indian</option>
                        </select>
                    </div>
                    <div className="add-price flex flex-col w-1/2">
                        <p className="font-medium mb-1">Product Price</p>
                        <input
                            onChange={onChangeHandler}
                            value={data.price}
                            type="number"
                            name="price"
                            placeholder="$20"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors"
                >
                    Save
                </button>
            </form>
        </div>

    )
}

export default Edit