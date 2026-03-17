import React from "react";

const Boton = ({label, onClick}) => {
    return (
        <button type="button" class="button btn btn-outline-primary" onClick={onClick}>{label}</button>
    );
};
export default Boton;