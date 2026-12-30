// POST /api/v1/callbacks  (Laravel: CallbackController@store). The "Request a call back" forms.
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking(event, '/callbacks', body, async () => ({ id: 0, status: 'new' }))
})
