// POST /api/v1/contact  (Laravel: ContactController@store). The contact page form.
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return postBooking(event, '/contact', body, async () => ({ id: 0 }))
})
