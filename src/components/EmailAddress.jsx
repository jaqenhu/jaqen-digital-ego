export default function EmailAddress({ address }) {
  const domainStart = address.lastIndexOf('@')

  return (
    <>
      {address.slice(0, domainStart)}<wbr />{address.slice(domainStart)}
    </>
  )
}
