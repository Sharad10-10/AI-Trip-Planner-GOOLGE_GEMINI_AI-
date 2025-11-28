export const SelectTravelList = [

    {
        id: '1',
        title: 'Solo',
        desc: 'A solo travel plan',
        icon: '✈️',
        people: '1 person'
    },

    {
        id: '2',
        title: 'Couple',
        desc: 'A sweet couple travel',
        icon: '💑',
        people: '2 people'
    },

    {
        id: '3',
        title: 'Family',
        desc: 'A group of loving adventure',
        icon: '👩‍👩‍👧‍👦',
        people: '4-5 people'
    },

    {
        id: '4',
        title: 'Friends',
        desc: 'A pack of crazy people',
        icon: '😎',
        people: '5-10 people'
    },


]

export const SelectBudgetOptions = [

    {
        id: '1',
        title: 'Cheap',
        desc: 'Staying concious of costs',
        icon: '🪙'
    },

    {
        id: '2',
        title: 'Moderate',
        desc: 'Keep cost on the average level',
        icon: '💵'

    },

    {
        id: '3',
        title: 'Luxury',
        desc: 'Nothing to worry about cost',
        icon: '💸'
    }

]


export const AI_PROMPT = `Generate travel plan for location: {location}, for {totalDays} for {traveler} with a {budget} ,give me a hotels options lists with at least 5-10 hotelname, hotel address, hotel's price per night, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placename, it's details, place image url, geo coordinates, ticket pricing(show pricing if available else show Free), time it takes to travel to each of the location for {totalDays} days with each day plan with perfect time to visit(like morning, afternoon, evening, night) in json format.`