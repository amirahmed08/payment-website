document.getElementById('add-money-btn').addEventListener('click', function(e) {
    e.preventDefault()
    const bank = document.getElementById('bank').value
    const accountNumber = document.getElementById('account-number').value
    const amount = parseInt(document.getElementById('add-amount').value)
    const pin = document.getElementById('add-pin').value
    // console.log(bank, accountNumber, amount, pin)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    if(accountNumber.length < 10) {
        alert('Account number must be 10 digit')
        return;
    }
    const validPin = 1234

    if(pin !== validPin) {
        alert('Pin number must be 4 digit and valid')
        return;
    } 
    const totalavilableBalance = availableBalance + amount  
    document.getElementById('available-balance').innerText = totalavilableBalance
    // console.log(totalavilableBalance)
})

// cash out money feature

document.getElementById('withdraw-btn').addEventListener("click",function(e) {
    e.preventDefault()
    const amount = parseInt(document.getElementById('withdraw-amount').value)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    // console.log(amount, availableBalance)

    const agentNumber = document.getElementById('agent-number').value
    const pinNumber = document.getElementById('pin-number').value

    if(agentNumber.length < 10) {
        alert('Account number must be 10 digit')
        return;
    }
    const validPin = 1234

    if(pinNumber !== validPin) {
        alert('Pin number must be 4 digit and valid')
        return;
    } 

     const totalavilableBalance = availableBalance - amount  
    document.getElementById('available-balance').innerText = totalavilableBalance
}) 
// toggling feature

document.getElementById('add-button').addEventListener('click', function() {
    document.getElementById('add-money-parent').style.display = 'block'
    document.getElementById('cash-out-parent').style.display = 'none'
})
document.getElementById('cash-out-button').addEventListener('click', function() {
    document.getElementById('add-money-parent').style.display = 'none'
    document.getElementById('cash-out-parent').style.display = 'block'
})