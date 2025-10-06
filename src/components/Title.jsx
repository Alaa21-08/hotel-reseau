import React from 'react'

const Title = ({ align, title, subTitle, font }) => {
    return (
        <div className={`flex flex-col justify-center items-center text-center ${align === "left" && "md:items-start md:text-left"}`}>
            <h1 className={`text-4xl md:text-[40px] ${font || "font-playfair"}`}>{title}</h1>
            <p>{subTitle}</p>
        </div>
    );
};

export default Title
