

const page = async({params }) => {
    const id = (await params).id

    return (
        <div>
            service dynamic page... id is {id}
        </div>
    );
};

export default page;