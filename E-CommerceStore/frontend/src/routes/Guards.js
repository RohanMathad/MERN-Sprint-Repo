export const getStoredUser = () => {

    const storedUser = localStorage.getItem('user');
    if(!storedUser || storedUser === 'undefined') return console.log('no stored user')

    try {
        return JSON.parse(storedUser)
    } catch (error) {
        return console.log('get stored user error')
    }

}


export const isUserLoggedIn = () => {
    const token = localStorage.getItem('token')
    return !!token
}

export const hasGrantedAccess = (roles) => {
    return () => {
        const user = getStoredUser();
        const currentRole = user?.role || ""
        return roles.includes(currentRole);
    }
}

export default {
    isUserLoggedIn,
    hasGrantedAccess
}