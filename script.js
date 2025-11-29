const bill = document.getElementById('bill')
const tip = document.getElementById('tip')
const person = document.getElementById('person')
const billper_p = document.getElementById('tbp')
const tipper_p = document.getElementById('tpp')
const btn = document.getElementById('button')
const Total_Amount = document.getElementById('total')

btn.addEventListener('click',()=>{
  const input_bill =parseFloat( bill.value)
  const input_tip = parseFloat(tip.value)
  const input_person= parseFloat(person.value)

  if (isNaN(input_bill) || isNaN(input_tip) || isNaN(input_person) || input_person <= 0) {
    alert('please fill all fields')
    return;
  }

  const total_bill_per_person = input_bill / input_person
  const totaltip_per_person =  input_tip / input_person

  billper_p.textContent = `₹${total_bill_per_person.toFixed(2)}`
  tipper_p.textContent = `₹${totaltip_per_person}`
  Total_Amount.textContent = `₹${(total_bill_per_person+totaltip_per_person).toFixed(2)}`
});
