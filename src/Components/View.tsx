import React from 'react';

const View = ({ user, Onclose }) => {
    return (
        <dialog open={user}>
            <h1>Profile {user?.name}</h1>
            <h3>Name: {user?.name}</h3>
            <h3>Job: {user?.job}</h3>
            <h3>City: {user?.city}</h3>
            <h3>Status: {user?.status ? "ACTIVE" : "INACTIVE"}</h3>
            <div>
                <button onClick={Onclose}>Cancel</button>
            </div>
        </dialog>
    );
}

export default View;
