const LandingPage = () => {

    const emitEvent = async (message) => {
        fetch('http://localhost:8080/producer/event', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message }),
        })    
        .then(response => {
            if(!response.ok) {
                throw new Error('Network response was not ok');
            }
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        })
    }
    
    const handleClick = async () => {
        emitEvent('user clicked the button');
    }
    return(
        <div className="w-full h-screen bg-blue-500 flex flex-col justify-center items-center gap-4">
            <h1 className="text-white text-3xl font-bold underline">
                This is a simple page 
            </h1>
            <button 
            onClick={handleClick}
            className="px-2 py-1 bg-green-300/30 rounded-xl cursor-pointer hover:bg-green-300/50 transition">
                Click Me to publish event
            </button>
        </div>
    )
}

export default LandingPage;