import React, { useEffect, useState } from "react";
import { getOneListing } from "../../services/listing";
import { useParams } from "react-router-dom";

const ListingDetails = () => {
    const params = useParams()
    console.log("params", params)

    const [listing, setListing] = useState({})

    useEffect(() => {
        async function getOneListingsData() {
            const oneListings = await getOneListing(params.id)
            setListing(oneListings)
        }
        getOneListingsData()
    }, [])


    return (
        <div>

            <h1>{listing.title}</h1>
            <img src={listing.image?.url} alt="" />
            <p>{listing.price}</p>
            <p>{listing.location}</p>
            <p>{listing.country}</p>
            <p>{listing.description}</p>
        </div>
    )
}


export default ListingDetails;