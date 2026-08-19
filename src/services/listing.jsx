import axios from "axios";

//get all listing
export const getAllListings = async (query) => {
    const allListings = await axios.post("http://localhost:8080/api/listing", query)
    console.log("aaaaaa", allListings)
    return allListings.data.listings
}


// get individual Listing
export const getOneListing = async (id) => {
    const oneListing = await axios.get(`http://localhost:8080/api/listing/${id}`)
    return oneListing.data.listing
}


//delete Listing
export const deleteListing = async (id) => {
    const response = await axios.delete(
        `http://localhost:8080/api/listing/${id}`,

    );

    return response.data;
};