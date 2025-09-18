**Generating User Avatars**
    - Each user needs a unique avatar. You will use the **DiceBear Avatars API** to generate one based on their `username`.
**Structure Your App:**
    - Inside the `src` folder, your main component will be `App.js`.
    - Consider creating a new component, `UserCard.js`, to represent a single user's profile.
**Fetch Data in `App.js`:**
    - Use the `useState` hook to store the list of users and a loading state.
    - Use the `useEffect` hook to fetch the user data when the component first loads. You can use the browser's built-in `fetch()` 
 **Display the User List:**
    - In `App.js`, conditionally render the loading indicator if the data is still being fetched.
    - Once the data arrives, map over the users array. For each `user` in the array, render your `<UserCard />` component, passing the user's data and avatar URL as props.
**Build the `UserCard.js` Component:**
    - This component will receive the user's details via `props`.
    - Arrange the data (name, email, phone, etc.) and display the avatar image.