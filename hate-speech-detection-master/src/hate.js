import React, { useState } from 'react';
import axios from 'axios';

function Hate() {
    const [ans, setAns] = useState("Predicted result will be displayed here");
    const [data, setData] = useState("");

    const f = async () => {
        try {
            const response = await axios.post("http://localhost:5000/predict", { data });
            setAns(response.data.result); // Update state with the result
            console.log(response.data.result); // Log the result for debugging
        } catch (error) {
            console.error("Error occurred:", error.message); // Log the error message
            console.error(error.response); // Log the response data if available
        }
    };

    return (
        <div>
            <div className='container'>
                <h2 className='text-center m-4'>Hate Speech Detection</h2>
                <form className='col-10 col-sm-8 col-md-6 form mx-auto border border-dark p-4 text-center'>
                    <div>
                        Enter text:
                        <br />
                        <input type="text" name="hatetext" id="hatetext" className='w-75' onChange={(e) => setData(e.target.value)} />
                    </div>
                    <button type='button' className='btn btn-success w-50 mt-3 text-center' onClick={f}>Submit</button>
                    <br />
                    <p className="display-5">{ans}</p>
                </form>
            </div>
        </div>
    );
}

export default Hate;
