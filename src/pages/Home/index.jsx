import React, { useEffect, useState } from 'react'
import { deleteListing, getAllListings } from '../../services/listing'
import { useNavigate } from 'react-router-dom'


const Home = () => {

    const [listings, setListings] = useState([])
    const navigate = useNavigate()

    const loadAllListings = (async () => {
        const allListingsData = await getAllListings({
            sort: {
                title: -1
            },
            filter: {
                price: {
                    min: 2500,
                    max: 4000
                }
            }
        })
        console.log("allListingsData", allListingsData)
        setListings(allListingsData)
    })

    useEffect(() => {
        loadAllListings()
    }, [])


    const deleteListingData = async (id) => {
        const deleteListingData = await deleteListing(id)
        if (deleteListingData) {
            loadAllListings()
        }
    }


    return (
        <div>
            {listings?.map((listing) => {
                return (
                    <>

                        <h4 style={{ cursor: "pointer" }} onClick={() => navigate(`/${listing?._id}`)}>{listing.title}</h4>
                        <button onClick={() => deleteListingData(listing?._id)}>Delete</button>

                    </>
                )
            })}
        </div>
    )
}


export default Home;