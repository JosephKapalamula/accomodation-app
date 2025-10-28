type SidebarMenuProps = {
    icon: React.ElementType;
    title: string;
}


export default function SidebarMenu({icon:Icon, title}: SidebarMenuProps) {
    return(
        <div className="flex mt-2  mb-2 py-4 pl-4 rounded-xl items-center group hover:shadow-xl hover:bg-gray-50 active:bg-green-500 ">
          <div className="bg-gray-100 group-hover:bg-green-100 rounded-lg p-1 "><Icon color="gray" size={20}/></div>
          <h1 className="ml-2 text-sm text-gray-700 active:text-white">{title}</h1>
        </div>
    )
}