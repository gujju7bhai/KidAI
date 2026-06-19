function FormInput({ label, id, type = 'text', ...props }) {
  return (
    <label className="form-field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type={type} {...props} />
    </label>
  )
}

export default FormInput
