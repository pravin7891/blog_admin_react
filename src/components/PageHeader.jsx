import React from 'react'
import { Link } from "react-router-dom";

function PageHeader({ header, link, linkText = "Add New"}) {
    return (
        <>
            <div className="pageHeader">
                { header }
                {
                    link && (
                        <Link to="/users/new" className="link">
                            { linkText }
                        </Link>
                    )
                }                
            </div>
        </>
    )
}

export default PageHeader
