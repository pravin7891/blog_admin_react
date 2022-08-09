import React from 'react'
import { Link } from "react-router-dom";

function PageHeader({ header, link, linkText = "Add New"}) {
    return (
        <>
            <div className="pageHeader">
                <h1>{ header }</h1>
                {
                    link && (
                        <Link to={link} className="link btn-primary">
                            { linkText }
                        </Link>
                    )
                }                
            </div>
        </>
    )
}

export default PageHeader
